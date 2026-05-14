const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { User, Candidate, Recruiter, Company } = require('../models');
const { ROLES, USER_STATUS } = require('../utils/constants');
const { signAccessToken, signRefreshToken } = require('../utils/jwt');
const { sendEmail } = require('./email.service');

const safeUser = (user) => {
  const plain = user.get ? user.get({ plain: true }) : user;
  delete plain.password;
  delete plain.refreshToken;
  delete plain.passwordResetToken;
  delete plain.passwordResetExpiresAt;
  delete plain.verificationToken;
  delete plain.verificationTokenExpiresAt;
  return plain;
};

const createTokenPair = (user) => {
  const payload = { id: user.id, role: user.role, email: user.email };
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload)
  };
};

const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

const pickProfileFields = (payload, allowedKeys) => {
  return allowedKeys.reduce((result, key) => {
    if (payload[key] !== undefined) {
      result[key] = payload[key];
    }
    return result;
  }, {});
};

const register = async (payload) => {
  const {
    fullName,
    email,
    password,
    phone,
    role,
    company: companyPayload,
    candidateProfile = {},
    recruiterProfile = {}
  } = payload;

  const candidateData = Object.keys(candidateProfile).length
    ? candidateProfile
    : pickProfileFields(payload, [
        'currentCompany',
        'designation',
        'totalExperience',
        'relevantExperience',
        'currentCTC',
        'expectedCTC',
        'noticePeriod',
        'preferredLocation',
        'skills',
        'education',
        'resumeUrl',
        'linkedinUrl',
        'githubUrl',
        'portfolioUrl',
        'aiScore'
      ]);

  const recruiterData = Object.keys(recruiterProfile).length
    ? recruiterProfile
    : pickProfileFields(payload, ['companyId', 'designation', 'officialEmail', 'subscriptionPlan', 'trialStatus']);

  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    const error = new Error('Email already exists');
    error.statusCode = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const verificationToken = crypto.randomBytes(32).toString('hex');

  const user = await User.create({
    fullName,
    email,
    password: hashedPassword,
    role,
    phone,
    status: USER_STATUS.ACTIVE,
    verificationToken: hashToken(verificationToken),
    verificationTokenExpiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
  });

  if (role === ROLES.CANDIDATE) {
    await Candidate.create({
      userId: user.id,
      ...candidateData
    });
  }

  if (role === ROLES.RECRUITER) {
    let companyId = recruiterData.companyId;

    if (!companyId) {
      const companySource = companyPayload || payload.company || pickProfileFields(payload, ['companyName', 'companyType', 'website', 'location', 'logoUrl', 'about']);
      const company = await Company.create(Object.keys(companySource).length ? companySource : { companyName: `${fullName} Company`, companyType: 'Service' });
      companyId = company.id;
    }

    await Recruiter.create({
      userId: user.id,
      companyId,
      ...recruiterData,
      companyId
    });
  }

  await sendEmail({
    to: email,
    subject: 'Verify your email',
    text: `Use this verification token: ${verificationToken}`,
    html: `<p>Welcome ${fullName}</p><p>Your verification token is: <strong>${verificationToken}</strong></p>`
  });

  const tokens = createTokenPair(user);
  user.refreshToken = tokens.refreshToken;
  await user.save();

  return {
    user: safeUser(user),
    ...tokens
  };
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ where: { email }, include: [{ model: Candidate, as: 'candidate' }, { model: Recruiter, as: 'recruiter' }] });

  if (!user) {
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }

  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }

  const tokens = createTokenPair(user);
  user.refreshToken = tokens.refreshToken;
  await user.save();

  return {
    user: safeUser(user),
    ...tokens
  };
};

const refresh = async ({ refreshToken }) => {
  const jwt = require('../utils/jwt');
  const decoded = jwt.verifyRefreshToken(refreshToken);
  const user = await User.findByPk(decoded.id);

  if (!user || user.refreshToken !== refreshToken) {
    const error = new Error('Invalid refresh token');
    error.statusCode = 401;
    throw error;
  }

  const tokens = createTokenPair(user);
  user.refreshToken = tokens.refreshToken;
  await user.save();

  return tokens;
};

const logout = async ({ user }) => {
  await user.update({ refreshToken: null });
  return { loggedOut: true };
};

const forgotPassword = async ({ email }) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    return { sent: true };
  }

  const resetToken = crypto.randomBytes(32).toString('hex');
  user.passwordResetToken = hashToken(resetToken);
  user.passwordResetExpiresAt = new Date(Date.now() + 60 * 60 * 1000);
  await user.save();

  await sendEmail({
    to: email,
    subject: 'Reset your password',
    text: `Use this reset token: ${resetToken}`,
    html: `<p>Your password reset token is: <strong>${resetToken}</strong></p>`
  });

  return { sent: true };
};

const resetPassword = async ({ token, password }) => {
  const hashedToken = hashToken(token);
  const user = await User.findOne({
    where: {
      passwordResetToken: hashedToken,
      passwordResetExpiresAt: { [require('sequelize').Op.gt]: new Date() }
    }
  });

  if (!user) {
    const error = new Error('Invalid or expired reset token');
    error.statusCode = 400;
    throw error;
  }

  user.password = await bcrypt.hash(password, 12);
  user.passwordResetToken = null;
  user.passwordResetExpiresAt = null;
  await user.save();

  return { reset: true };
};

const verifyEmail = async ({ token }) => {
  const hashedToken = hashToken(token);
  const user = await User.findOne({
    where: {
      verificationToken: hashedToken,
      verificationTokenExpiresAt: { [require('sequelize').Op.gt]: new Date() }
    }
  });

  if (!user) {
    const error = new Error('Invalid or expired verification token');
    error.statusCode = 400;
    throw error;
  }

  user.emailVerified = true;
  user.verificationToken = null;
  user.verificationTokenExpiresAt = null;
  await user.save();

  return { verified: true };
};

module.exports = {
  register,
  login,
  refresh,
  logout,
  forgotPassword,
  resetPassword,
  verifyEmail,
  safeUser
};

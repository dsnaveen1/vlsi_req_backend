const buildPagination = ({ page = 1, limit = 10, total = 0 }) => {
  const currentPage = Math.max(Number(page) || 1, 1);
  const pageSize = Math.min(Math.max(Number(limit) || 10, 1), 100);
  const offset = (currentPage - 1) * pageSize;
  const totalPages = Math.max(Math.ceil(total / pageSize), 1);

  return {
    page: currentPage,
    limit: pageSize,
    offset,
    total,
    totalPages
  };
};

module.exports = { buildPagination };

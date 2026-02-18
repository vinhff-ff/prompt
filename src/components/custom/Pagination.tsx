import { Pagination } from "antd";

interface Props {
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}

const PaginationCommon = ({
  page,
  pageSize,
  total,
  onChange,
}: Props) => {
  return (
    <div className="pagination-custom">
      <Pagination
        current={page}
        pageSize={pageSize}
        total={total}
        showSizeChanger={false}
        onChange={onChange}
      />

    </div>

  );
};

export default PaginationCommon;

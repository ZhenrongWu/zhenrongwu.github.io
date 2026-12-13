type PageTitleProps = { plain: string; accent: string };

const PageTitle = ({ plain, accent }: PageTitleProps) => (
  <div className="page-title">
    <h1 className="display-4 fw-bold">
      {plain}
      <span className="text-lavender">{accent}</span>
    </h1>
  </div>
);

export default PageTitle;

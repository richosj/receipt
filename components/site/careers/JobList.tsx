import { CAREERS_JOBS } from "@/lib/site/content/subpages";

export function JobList() {
  return (
    <div className="corp-jobs">
      <div className="corp-board__head corp-jobs__head" aria-hidden>
        <span className="corp-jobs__col-title">직무</span>
        <span className="corp-jobs__col-team">부서</span>
        <span className="corp-jobs__col-type">고용형태</span>
        <span className="corp-jobs__col-status">상태</span>
      </div>
      <ul className="corp-jobs__list">
        {CAREERS_JOBS.map((job) => (
          <li key={job.title} className="corp-jobs__row group">
            <div className="corp-jobs__col-title min-w-0">
              <p className="corp-jobs__title">{job.title}</p>
              <p className="corp-jobs__desc">{job.desc}</p>
            </div>
            <span className="corp-jobs__col-team">{job.team}</span>
            <span className="corp-jobs__col-type">{job.type}</span>
            <span className="corp-jobs__status">채용중</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

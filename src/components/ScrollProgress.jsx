export default function ScrollProgress({ progress }) {
  return (
    <div className="scroll-progress" role="progressbar" aria-label="Page scroll progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(progress)}>
      <span style={{ width: `${progress}%` }} />
    </div>
  );
}

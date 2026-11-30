/** Label that rolls up to a duplicate of itself on hover (CSS only); the copy is hidden from assistive tech. */
export default function Roll({ children }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

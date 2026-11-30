/** Section heading with a line mask, so GSAP can raise the text out of it. */
export default function Heading({ id, children }) {
  return (
    <h2 id={id} className="h2" data-heading>
      <span>{children}</span>
    </h2>
  );
}

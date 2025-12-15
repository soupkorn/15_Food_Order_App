export default function Input({ label, id, required = false, ...props }) {
  return (
    <p className="control">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} required={required} {...props} />
    </p>
  );
}

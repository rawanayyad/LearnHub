type Props = React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string };

export default function Field({ label, name, ...rest }: Props) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        required
        className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 placeholder:text-gray-500"
        {...rest}
      />
    </div>
  );
}

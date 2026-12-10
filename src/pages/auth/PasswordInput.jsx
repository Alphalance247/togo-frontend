import { useState } from "react";
import { FaRegEyeSlash } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";

/**
 * Password field with a show / hide toggle, in the auth pages' style.
 */
const PasswordInput = ({
  id,
  label,
  value,
  onChange,
  error,
  placeholder = "Enter Password",
  autoComplete = "new-password",
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
      <label
        htmlFor={id}
        className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none"
      >
        {label}
      </label>
      <div className="relative w-full">
        <input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={({ target }) => onChange(target.value)}
          placeholder={placeholder}
          className="input-email w-full p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute top-1/2 right-3 transform -translate-y-1/2"
          onClick={() => setVisible((prev) => !prev)}
        >
          {visible ? <IoEyeOutline /> : <FaRegEyeSlash />}
        </button>
      </div>
      {error && (
        <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
          {error}
        </div>
      )}
    </div>
  );
};

export default PasswordInput;

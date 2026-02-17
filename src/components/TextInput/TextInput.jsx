function TextInput({
  type = "text",
  lable,
  placeholder = "Enter your input here",
  value,
  onchangeHandler,
}) {
  return (
    <lable>
      <span className="text-gray-700">{lable}</span>
      <input
        className="px-4 py-2 border border-gray-500 w-full"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onchangeHandler}
      />
    </lable>
  );
}

export default TextInput;

import css from "./SearchBox.module.css";
interface FormProps {
  onSubmit: (value: string) => void;
  searchedQuery: string;
}

export default function SearchBox({ onSubmit, searchedQuery }: FormProps) {
  return (
    <input
      className={css.input}
      type="text"
      defaultValue={searchedQuery}
      placeholder="Search notes"
      onChange={(e) => onSubmit(e.target.value)}
    />
  );
}

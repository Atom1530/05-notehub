import css from "./SearchBox.module.css";

interface SearchBoxProps {
  onSubmit: (value: string) => void;
  searchedQuery: string;
}

export default function SearchBox({ onSubmit, searchedQuery }: SearchBoxProps) {
  return (
    <input
      className={css.input}
      type="text"
      defaultValue={searchedQuery}
      placeholder="Search notes"
      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
        onSubmit(e.target.value)
      }
    />
  );
}

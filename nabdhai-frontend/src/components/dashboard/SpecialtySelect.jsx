import { specialtiesApi } from "../../api/specialtiesApi";
import { useFetch } from "../../hooks/useFetch";
import ErrorMessage from "../common/ErrorMessage";
import Select from "../common/Select";

export default function SpecialtySelect({ value, onChange }) {
  const { data, loading, error, reload } = useFetch(specialtiesApi.getAll);
  const specialties = (data ?? []).filter((s) => s.isActive);

  return (
    <div className="space-y-2">
      <Select
        id="acc-specialty"
        label="التخصص"
        name="specialtyId"
        required
        value={value}
        onChange={onChange}
        disabled={loading}
      >
        <option value="">
          {loading ? "جاري تحميل التخصصات..." : "اختر التخصص"}
        </option>
        {specialties.map((s) => (
          <option key={s.specialtyId} value={s.specialtyId}>
            {s.name?.trim()}
          </option>
        ))}
      </Select>

      {error && (
        <>
          <ErrorMessage>{error}</ErrorMessage>
          <button
            type="button"
            onClick={reload}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100"
          >
            إعادة المحاولة
          </button>
        </>
      )}
    </div>
  );
}

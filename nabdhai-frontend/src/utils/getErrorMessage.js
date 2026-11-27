export default function getErrorMessage(err) {
  return (
    err.response?.data?.message ||
    err.response?.data?.title ||
    "حدث خطأ، حاول مرة أخرى."
  );
}

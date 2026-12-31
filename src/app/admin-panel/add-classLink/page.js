import AddForm from "./AddForm";

export default async function AddClassLinkPage({ searchParams }) {
  const params = await searchParams;
  const batchId = params?.batchId;

  return <AddForm batchId={batchId} />;
}

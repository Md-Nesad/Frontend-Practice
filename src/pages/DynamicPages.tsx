import { useParams } from "react-router-dom";

export default function DynamicPages() {
  const { pageId } = useParams();
  return (
    <div>
      <h1>You are visiting dynamic number : {pageId}</h1>
    </div>
  );
}

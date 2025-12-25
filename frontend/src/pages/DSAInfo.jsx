export default function DSAInfo() {
  return (
    <div className="page-container">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">DSA Info</h1>
        <p className="text-slate-500 mt-1">Information about data structures used in the project.</p>
      </div>

      <div className="space-y-4">
        <p>The backend implements several data structures for educational purposes:</p>
        <ul className="list-disc ml-6">
          <li>Hash Map — budgets and category totals</li>
          <li>Doubly Linked List — transaction history</li>
          <li>Binary Search Tree — date-sorted transactions</li>
          <li>Max Heap — top expenses</li>
          <li>Queue — bills</li>
          <li>Stack — undo / recent transactions</li>
          <li>Trie — category autocomplete</li>
        </ul>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Analytics() {
  const [topExpenses, setTopExpenses] = useState([]);

  useEffect(() => {
    const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
    fetch(`${API}/analytics/top-expenses?count=5`)
      .then((r) => r.json())
      .then((data) => setTopExpenses(data.topExpenses || []))
      .catch(() => {});
  }, []);

  return (
    <div className="page-container">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-slate-500 mt-1">DSA-powered analytics and reports</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          {topExpenses.length === 0 ? (
            <p className="text-slate-500">No data available</p>
          ) : (
            <ul className="space-y-2">
              {topExpenses.map((t, i) => (
                <li key={i} className="flex justify-between">
                  <span>{t.description || t.category}</span>
                  <span className="font-medium">${t.amount}</span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

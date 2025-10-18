import { activities } from "@/data/mock";
import { format } from "date-fns";

export function ActivityFeed() {
  const items = [...activities].sort((a, b) => +new Date(b.date) - +new Date(a.date));
  return (
    <div className="bg-white border rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-3">Activity</h2>
      <ul className="space-y-3">
        {items.map((a) => (
          <li key={a.id} className="flex items-start gap-3">
            <div className="mt-1 h-2 w-2 rounded-full bg-gray-400" />
            <div>
              <div className="text-sm text-gray-900">{a.message}</div>
              <div className="text-xs text-gray-500">{format(new Date(a.date), "PP p")}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Progress({ done, all }: { done: number; all: number }) {
  const percent = Math.round((done / all) * 100);

  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">
          {done} of {all} lessons
        </span>
        <span className="font-semibold">{percent}%</span>
      </div>
      <div
        role="progressbar"
        aria-label="Course progress"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200"
      >
        <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

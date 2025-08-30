export default function Question({ data, current, total, onAnswer }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">
        Question {current + 1} of {total}
      </h2>
      <p
        className="mb-4"
        dangerouslySetInnerHTML={{ __html: data.q }}
      ></p>
      <div className="grid gap-2">
        {data.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => onAnswer(opt)}
            className="p-2 rounded-xl bg-blue-500 text-white hover:bg-blue-600"
            dangerouslySetInnerHTML={{ __html: opt }}
          ></button>
        ))}
      </div>
    </div>
  );
}

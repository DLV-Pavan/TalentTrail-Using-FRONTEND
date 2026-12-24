import React from 'react';

export default function StarRating({ value = 0, onChange, readOnly = false, label }) {
  const numericValue = Number(value) || 0;
  const stars = [1, 2, 3, 4, 5];

  return (
    <div>
      {label && (
        <div className="d-flex justify-content-between align-items-center mb-1">
          <span className="small fw-semibold text-dark">{label}</span>
          <span className="badge bg-primary-subtle text-primary border border-primary-subtle">
            {numericValue.toFixed(1)} / 5.0
          </span>
        </div>
      )}
      <div className="d-flex align-items-center gap-1">
        {stars.map((star) => {
          const isFull = numericValue >= star;
          const isHalf = !isFull && numericValue >= star - 0.5;
          const iconClass = isFull
            ? 'bi-star-fill text-warning'
            : isHalf
            ? 'bi-star-half text-warning'
            : 'bi-star text-secondary opacity-50';

          if (readOnly) {
            return <i key={star} className={`bi ${iconClass} fs-6`}></i>;
          }

          return (
            <button
              key={star}
              type="button"
              onClick={() => onChange && onChange(star)}
              className="btn btn-link p-0 border-0 text-decoration-none"
              title={`Rate ${star} out of 5`}
            >
              <i className={`bi ${iconClass} fs-4`}></i>
            </button>
          );
        })}

        {!readOnly && (
          <div className="ms-2 d-flex gap-1">
            <select
              className="form-select form-select-sm py-0 px-2"
              style={{ width: '82px', fontSize: '0.78rem' }}
              value={numericValue}
              onChange={(e) => onChange && onChange(Number(e.target.value))}
              aria-label={label || 'Numeric score'}
            >
              {[1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5].map((score) => (
                <option key={score} value={score}>
                  {score.toFixed(1)}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import type { HeritageLanguage } from '../../design/Heritage';
import { getDistanceMeters } from '../../utils/distance';
import type { Poi } from './types';

const labels = {
  vi: {
    title: 'Tính khoảng cách giữa hai điểm',
    first: 'Điểm thứ nhất',
    second: 'Điểm thứ hai',
    placeholder: 'Chọn điểm tham quan',
    result: 'Khoảng cách đường chim bay',
  },
  en: {
    title: 'Measure distance between destinations',
    first: 'First destination',
    second: 'Second destination',
    placeholder: 'Select a destination',
    result: 'Straight-line distance',
  },
  zh: {
    title: '计算两景点之间的距离',
    first: '第一个景点',
    second: '第二个景点',
    placeholder: '选择景点',
    result: '直线距离',
  },
};

export function PoiDistanceCalculator({ pois, language }: { pois: readonly Poi[]; language: HeritageLanguage }) {
  const [firstId, setFirstId] = useState('');
  const [secondId, setSecondId] = useState('');
  if (pois.length < 2) return null;

  const first = pois.find((poi) => poi.id === firstId);
  const second = pois.find((poi) => poi.id === secondId);
  const distance = first && second ? getDistanceMeters(first, second) : null;
  const text = labels[language];
  const fields = [
    { key: 'first', label: text.first, poi: first, other: second, select: setFirstId },
    { key: 'second', label: text.second, poi: second, other: first, select: setSecondId },
  ];

  return (
    <details className="heritage-distance">
      <summary>{text.title}</summary>
      <div className="heritage-distance-fields">
        {fields.map(({ key, label, poi, other, select }) => (
          <label key={key}>
            {label}
            <select className="heritage-language" value={poi?.id ?? ''} onChange={(event) => select(event.currentTarget.value)}>
              <option value="">{text.placeholder}</option>
              {pois.map(({ id, content }) => (
                <option key={id} value={id} disabled={id === other?.id}>{content.name}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <output className="heritage-distance-result">
        {distance !== null && <>
          <span>{text.result}</span>
          <strong>{(distance >= 1_000 ? distance / 1_000 : distance).toLocaleString(language, {
            style: 'unit',
            unit: distance >= 1_000 ? 'kilometer' : 'meter',
            maximumFractionDigits: distance >= 1_000 ? 2 : 0,
          })}</strong>
        </>}
      </output>
    </details>
  );
}

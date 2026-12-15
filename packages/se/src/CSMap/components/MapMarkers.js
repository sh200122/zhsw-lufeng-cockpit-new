import React, { useMemo } from 'react';
import { Dom } from '@vtx/cs-map';
import MapMarker from './MapMarker';

export default function MapMarkers(props) {
  const {
    points = [],
    activeId,
    hoverId,
    onHover,
    onSelect,
    onClose,
  } = props;

  const ripplePoints = useMemo(
    () => points.filter((item) => item.showRipple),
    [points],
  );

  if (!points.length) {
    return null;
  }

  return (
    <>
      {points.map((item) => {
        const active = activeId === item.id;
        const hovered = hoverId === item.id;

        return (
          <Dom
            key={item.id}
            data={item.data}
            positioning="center-center"
            style={{ zIndex: hovered || active ? 12 : 10 }}
          >
            <MapMarker
              title={item.title}
              type={item.type}
              active={active}
              hovered={hovered}
              showRipple={item.showRipple}
              list={item.list}
              onClick={() => onSelect?.(item)}
              onMouseEnter={() => onHover?.(item.id)}
              onMouseLeave={() => onHover?.(null)}
              onClose={() => onClose?.(item)}
            />
          </Dom>
        );
      })}
    </>
  );
}

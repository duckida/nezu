function getDistanceToSegment(ix:number, iy:number, x1:number, y1:number, x2: number, y2:number) { // this gets the distance from the inputted point to a line segment (line connecting 2 points)
  // first, we make a vector based on the segment points.
  const deltaX = x2 - x1;
  const deltaY = y2 - y1;

  // next, we find the length of the segment, using pythagoras theorem
  // we keep it squared because there's no need of the square rooted one
  const squaredLength = deltaX ** 2 + deltaY ** 2;
  if (squaredLength === 0) { return Math.hypot(ix - x1, iy - y1); } // the segment is just 1 point, so return distance from our point to that one using hypot

  let t = ((ix - x1) * deltaX + (iy - y1) * deltaY) / squaredLength; // this is ai generated; t = how far along the segment (0.25 = 25% etc.)
  t = Math.max(0, Math.min(t, 1)); // this makes sure 0<=t<=1 by making sure it chooses the smallest from t/1, then biggest from 0/t

  // this finds from the base, what is the closest point on the line to the input (based on t)
  const closestX = x1 + (deltaX * t)
  const closestY = y1 + (deltaY * t)

  return Math.hypot(ix - closestX, iy - closestY); // ai generated; distance between closest point and the input using pythagoras.
}


export function getStrokeAt(x: number, y: number, radius: number, allStrokes) {
  let possibleStrokes = [];

  // this checks which strokes of all have are in the bounding box similar to the point
  for (const stroke of allStrokes) {
    const margin = radius + (stroke.thickness / 2);

    if ((stroke.boundingBox[0] - margin <= x)
      && (stroke.boundingBox[2] + margin >= x)
      && (stroke.boundingBox[1] - margin <= y)
      && (stroke.boundingBox[3] + margin >= y))
    {
      possibleStrokes.push(stroke);
    }
  }

  possibleStrokes.reverse() // reverse it so the one on top gets picked

  // and this filters it from the possible to the one it is
  for (const stroke of possibleStrokes) {
    const margin = radius + (stroke.thickness / 2);

    for (let i = 0; i < stroke.points.length - 1; i++) { // iterates through the points in a stroke
      const [x1, y1] = stroke.points[i] // the first point
      const [x2, y2] = stroke.points[i + 1] // the next point

      if (getDistanceToSegment(x, y, x1, y1, x2, y2) <= margin) { // ooh we found one that matches
        return stroke; // return it
      }

    }
  }

  return null; // if we didn't find anything
}

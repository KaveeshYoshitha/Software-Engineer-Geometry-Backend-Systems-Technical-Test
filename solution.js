/**
 * 1. Calculate the Cross Product for three points
 * O, A, and B are points in the form {x, y}.
 */
function crossProduct(O, A, B) {
  return (A.x - O.x) * (B.y - O.y) - (A.y - O.y) * (B.x - O.x);
}

/**
 * 2. Calculate the Euclidean distance between two points
 */
function getDistance(P1, P2) {
  return Math.sqrt(Math.pow(P2.x - P1.x, 2) + Math.pow(P2.y - P1.y, 2));
}

/**
 * 3. Construct the Convex Hull using Andrew's Monotone Chain algorithm
 */
function buildConvexHull(points) {
  const n = points.length;
  // A Convex Hull cannot be formed with fewer than 3 points
  if (n <= 2) return points;

  // Sort by X coordinate, and if X is equal, by Y coordinate
  points.sort((a, b) => (a.x === b.x ? a.y - b.y : a.x - b.x));

  const hull = [];

  // Build Lower Hull
  for (let i = 0; i < n; i++) {
    while (
      hull.length >= 2 &&
      crossProduct(hull[hull.length - 2], hull[hull.length - 1], points[i]) <= 0
    ) {
      hull.pop();
    }
    hull.push(points[i]);
  }

  // Build Upper Hull
  const t = hull.length + 1;
  for (let i = n - 2; i >= 0; i--) {
    while (
      hull.length >= t &&
      crossProduct(hull[hull.length - 2], hull[hull.length - 1], points[i]) <= 0
    ) {
      hull.pop();
    }
    hull.push(points[i]);
  }

  // Remove the last point to prevent the starting point from appearing twice
  hull.pop();

  return hull;
}

function getMinimumPathLength(rectangles) {
  const points = [];

  // Step 1: Convert all rectangles into 4 corner points
  for (let i = 0; i < rectangles.length; i++) {
    const [x1, y1, x2, y2] = rectangles[i];
    points.push({ x: x1, y: y1 });
    points.push({ x: x1, y: y2 });
    points.push({ x: x2, y: y1 });
    points.push({ x: x2, y: y2 });
  }

  // Step 2: Get the Convex Hull
  const hull = buildConvexHull(points);

  // Step 3: Calculate the Perimeter of the Convex Hull
  let perimeter = 0;
  const numPointsInHull = hull.length;

  if (numPointsInHull > 1) {
    for (let i = 0; i < numPointsInHull; i++) {
      const nextIndex = (i + 1) % numPointsInHull;
      perimeter += getDistance(hull[i], hull[nextIndex]);
    }
  }

  return perimeter;
}

// Example usage:
// N number of rectangles
const machines = [
  [0, 0, 4, 4], // Machine 1: (0,0) to (4,4)
  [5, 5, 9, 9], // Machine 2: (5,5) to (9,9)
];

const shortestPath = getMinimumPathLength(machines);

// Output with at least 10^-6 precision
console.log(shortestPath.toFixed(6));

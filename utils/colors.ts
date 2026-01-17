// Simple hash function to generate a consistent color from a string
export function stringToColor(str: string) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  // Convert to hex
  let color = '#';
  for (let i = 0; i < 3; i++) {
    const value = (hash >> (i * 8)) & 0xFF;
    color += ('00' + value.toString(16)).substr(-2);
  }
  return color;
}

// Generate a gradient based on the brand name
export function getGradient(name: string) {
    const c1 = stringToColor(name);
    const c2 = stringToColor(name + "accent");
    return `linear-gradient(135deg, ${c1}, ${c2})`;
}
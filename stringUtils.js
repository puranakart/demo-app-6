function capitalize(value) {
  const text = String(value);

  if (text.length === 0) {
    return "";
  }

  return text.charAt(0).toUpperCase() + text.slice(1);
}

function reverse(value) {
  return String(value).split("").reverse().join("");
}

console.log(capitalize("hello"));
console.log(reverse("abc"));

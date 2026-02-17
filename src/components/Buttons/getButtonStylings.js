function getButtonStylings(getStyles) {
  if (getStyles === "primary") {
    return "bg-blue-500";
  } else if (getStyles === "secondary") {
    return "bg-gray-500";
  } else if (getStyles === "error") {
    return "bg-red-500";
  } else if (getStyles === "warning") {
    return "bg-yellow-500";
  } else if (getStyles === "success") {
    return "bg-green-500";
  }
}

export default getButtonStylings;

/**
 * Single Responsibility Principle
 * our module, class or function should handle one reposnibilty it will be better
 *
 */

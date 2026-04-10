
let hasUniform = true;
let hasIdCard = false;

// Using && (both must be true)
if (hasUniform && hasIdCard) {
    console.log("Allowed into assembly (strict rule)");
} else {
    console.log("Not allowed into assembly (strict rule)");
}

// Using || (either one is enough)
if (hasUniform || hasIdCard) {
    console.log("Allowed into assembly with at least one requirement (flexible rule)");
} else {
    console.log("Not allowed into assembly (flexible rule)");
}

// Using ! (opposite of a variable)
console.log("Does NOT have uniform:", !hasUniform);
console.log("Does NOT have ID card:", !hasIdCard);
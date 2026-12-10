// Returns an object of field -> message. Empty object means the form is valid.
export function validateCheckout(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!form.address.trim()) errors.address = "Address is required.";
  return errors;
}

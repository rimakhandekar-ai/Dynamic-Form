import type { Validation } from "../components/FormSection/FormSection";

export const validateInput = (value: string, validation: Validation[]) => {
    for (const rule of validation) {
      switch (rule?.type) {
        case "required":
          if (!value || value === "") {
            return rule.message;
          }
          break;

        case "minLength":
          if (value && rule.value !== undefined && value.length < rule?.value) {
            return rule.message;
          }
          break;

        case "maxLength":
          if (value && rule.value !== undefined && value.length > rule?.value) {
            return rule.message;
          }
          break;
          
        default:
          break;
      }
    }
  };
import { registerForm } from "@/lib/forms/registry";
import { customerIntakeDefinition } from "@/lib/forms/definitions/customerIntake";
import { newApiDefinition } from "@/lib/forms/definitions/newApi";

export const allFormDefinitions = [
    customerIntakeDefinition,
    newApiDefinition,
];

export function registerAllForms() {
    for (const def of allFormDefinitions) {
        registerForm(def);
    }
}



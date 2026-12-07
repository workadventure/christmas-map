/// <reference types="@workadventure/iframe-api-typings" />

import { bootstrapExtra } from "@workadventure/scripting-api-extra";

WA.onInit().then(() => {
    // Bootstraps the Scripting API Extra library (advanced map properties/features)
    bootstrapExtra().catch(e => console.error(e));
}).catch(e => console.error(e));

export {};

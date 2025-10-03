/* eslint-disable @typescript-eslint/naming-convention */
import React from 'react';
import { EXTENSION_CONSTANT } from 'constant';

function Button(){
    return (
        <button id={EXTENSION_CONSTANT.ELEMENT_IDS.TRIGGER_MESSAGE_BUTTON}>
            Click to show message
        </button>
    );
}

export default Button;
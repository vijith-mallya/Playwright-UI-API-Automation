import Ajv from 'ajv';

export function createValidator(schema: object) {
    const ajv = new Ajv();

    return ajv.compile(schema);
}


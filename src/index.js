import { randomBytes } from 'node:crypto';
import { join, resolve } from 'node:path';

export function uniqueFilename(path, extension = '') {
    const ext = extension && extension[0] !== '.' ? '.' + extension : extension;
    const name = [Date.now(), process.pid, randomBytes(8).toString('hex')].join('-') + ext;

    // Any separator would let the name escape the path, backslash included since it is one on windows,
    // and we check the built name since that's the exact string joined
    if (/[/\\]/.test(name)) {
        throw new Error('Invalid extension');
    }

    return join(resolve(path), name);
}

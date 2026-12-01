import assert from 'node:assert/strict';
import test from 'node:test';

import { ConsultedPlace } from '../src/models/metrics/ConsultedPlace.js';
import { findNumberOfConsultationsById } from '../src/repositories/metrics.repository.js';
import { getNumberOfViewsPlace } from '../src/services/metrics.service.js';

test('counts and returns consultations for the requested place', async (context) => {
    const countDocuments = context.mock.method(ConsultedPlace, 'countDocuments', async () => 3);

    const result = await getNumberOfViewsPlace(7);

    assert.equal(result, 3);
    assert.deepEqual(countDocuments.mock.calls[0].arguments[0], { placeId: 7 });
    assert.equal(countDocuments.mock.callCount(), 1);
});

test('returns zero when no consultation matches the place', async (context) => {
    context.mock.method(ConsultedPlace, 'countDocuments', async () => 0);

    assert.equal(await findNumberOfConsultationsById(8), 0);
});

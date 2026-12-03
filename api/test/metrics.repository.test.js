import assert from 'node:assert/strict';
import test from 'node:test';

import { ConsultedPlace } from '../src/models/metrics/ConsultedPlace.js';
import { RequestedPlace } from '../src/models/metrics/RequestedPlace.js';
import { Place } from '../src/models/Place.js';
import { findNumberOfConsultationsById } from '../src/repositories/metrics.repository.js';
import { getAllEventsOfAllPublishedPlaces, getNumberOfViewsPlace } from '../src/services/metrics.service.js';

test('counts and returns consultations for the requested place', async (context) => {
    const countDocuments = context.mock.method(ConsultedPlace, 'countDocuments', async () => 3);
    context.mock.method(RequestedPlace, 'countDocuments', async () => 2);

    const result = await getNumberOfViewsPlace(7);

    assert.deepEqual(result, { nbrConsultations: 3, nbrRequest: 2 });
    assert.deepEqual(countDocuments.mock.calls[0].arguments[0], { placeId: 7 });
    assert.equal(countDocuments.mock.callCount(), 1);
});

test('returns zero when no consultation matches the place', async (context) => {
    context.mock.method(ConsultedPlace, 'countDocuments', async () => 0);

    assert.equal(await findNumberOfConsultationsById(8), 0);
});

test('counts both event types for published places within the requested period', async (context) => {
    const findAll = context.mock.method(Place, 'findAll', async () => [
        { placeId: 7 },
        { placeId: 9 }
    ]);
    const consultations = context.mock.method(ConsultedPlace, 'countDocuments', async () => 5);
    const requests = context.mock.method(RequestedPlace, 'countDocuments', async () => 3);
    const before = Date.now();

    const result = await getAllEventsOfAllPublishedPlaces(30);

    const after = Date.now();
    assert.deepEqual(result, { nbrConsultations: 5, nbrRequest: 3 });
    assert.deepEqual(findAll.mock.calls[0].arguments[0], {
        where: { status: 'published' },
        attributes: ['placeId']
    });
    for (const count of [consultations, requests]) {
        assert.equal(count.mock.callCount(), 1);
        const filter = count.mock.calls[0].arguments[0];
        assert.deepEqual(filter.placeId, { $in: [7, 9] });
        assert.ok(filter.createdAt.$gte instanceof Date);
        assert.ok(filter.createdAt.$gte.getTime() >= before - 30 * 24 * 60 * 60 * 1000);
        assert.ok(filter.createdAt.$gte.getTime() <= after - 30 * 24 * 60 * 60 * 1000);
    }
});

test('returns zero without querying MongoDB when no place is published', async (context) => {
    context.mock.method(Place, 'findAll', async () => []);
    const consultations = context.mock.method(ConsultedPlace, 'countDocuments');
    const requests = context.mock.method(RequestedPlace, 'countDocuments');

    assert.deepEqual(await getAllEventsOfAllPublishedPlaces(60), {
        nbrConsultations: 0,
        nbrRequest: 0
    });
    assert.equal(consultations.mock.callCount(), 0);
    assert.equal(requests.mock.callCount(), 0);
});

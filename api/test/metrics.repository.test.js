import assert from 'node:assert/strict';
import test from 'node:test';

import { ConsultedPlace } from '../src/models/metrics/ConsultedPlace.js';
import { RequestedPlace } from '../src/models/metrics/RequestedPlace.js';
import { Place } from '../src/models/Place.js';
import { findNumberOfConsultationsById, findTopFiveEvents } from '../src/repositories/metrics.repository.js';
import { getAllEventsOfAllPublishedPlaces, getNumberOfViewsPlace, getTopFiveEvents } from '../src/services/metrics.service.js';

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
        attributes: ['placeId', 'name']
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

test('returns the five published places with the highest conversion rates and their totals', async (context) => {
    const consultations = context.mock.method(ConsultedPlace, 'aggregate', async () => [
        { _id: 1, count: 10 },
        { _id: 2, count: 4 },
        { _id: 3, count: 10 },
        { _id: 4, count: 5 },
        { _id: 5, count: 10 },
        { _id: 6, count: 2 },
        { _id: 7, count: 3 }
    ]);
    const requests = context.mock.method(RequestedPlace, 'aggregate', async () => [
        { _id: 1, count: 3 },
        { _id: 2, count: 3 },
        { _id: 3, count: 5 },
        { _id: 4, count: 4 },
        { _id: 5, count: 5 },
        { _id: 8, count: 2 }
    ]);
    const placeIds = [1, 2, 3, 4, 5, 6, 7, 8];

    assert.deepEqual(await findTopFiveEvents(placeIds), [
        { placeId: 4, nbrConsultations: 5, nbrRequest: 4 },
        { placeId: 2, nbrConsultations: 4, nbrRequest: 3 },
        { placeId: 3, nbrConsultations: 10, nbrRequest: 5 },
        { placeId: 5, nbrConsultations: 10, nbrRequest: 5 },
        { placeId: 1, nbrConsultations: 10, nbrRequest: 3 }
    ]);
    for (const aggregate of [consultations, requests]) {
        assert.deepEqual(aggregate.mock.calls[0].arguments[0], [
            { $match: { placeId: { $in: placeIds } } },
            { $group: { _id: '$placeId', count: { $sum: 1 } } }
        ]);
        assert.equal(aggregate.mock.callCount(), 1);
    }
});

test('returns no places without querying MongoDB when no place ID is provided', async (context) => {
    const consultations = context.mock.method(ConsultedPlace, 'aggregate');
    const requests = context.mock.method(RequestedPlace, 'aggregate');

    assert.deepEqual(await findTopFiveEvents([]), []);
    assert.equal(consultations.mock.callCount(), 0);
    assert.equal(requests.mock.callCount(), 0);
});

test('includes consulted places with no requests when fewer than five places qualify', async (context) => {
    context.mock.method(ConsultedPlace, 'aggregate', async () => [
        { _id: 2, count: 3 },
        { _id: 1, count: 5 }
    ]);
    context.mock.method(RequestedPlace, 'aggregate', async () => [
        { _id: 1, count: 2 }
    ]);

    assert.deepEqual(await findTopFiveEvents([1, 2]), [
        { placeId: 1, nbrConsultations: 5, nbrRequest: 2 },
        { placeId: 2, nbrConsultations: 3, nbrRequest: 0 }
    ]);
});

test('adds published place names to the ranked event totals', async (context) => {
    context.mock.method(Place, 'findAll', async () => [
        { placeId: 1, name: 'Premier lieu' },
        { placeId: 2, name: 'Deuxième lieu' },
        { placeId: 3, name: 'Sans consultation' }
    ]);
    context.mock.method(ConsultedPlace, 'aggregate', async () => [
        { _id: 1, count: 10 },
        { _id: 2, count: 4 }
    ]);
    context.mock.method(RequestedPlace, 'aggregate', async () => [
        { _id: 1, count: 3 },
        { _id: 2, count: 3 }
    ]);

    assert.deepEqual(await getTopFiveEvents(), [
        { placeId: 2, name: 'Deuxième lieu', consulted: 4, requested: 3 },
        { placeId: 1, name: 'Premier lieu', consulted: 10, requested: 3 }
    ]);
});

import { HomeAssistant } from "custom-card-helpers";
import ErgastClient from "../../src/api/ergast-client";
import LocalStorageMock from "../testdata/localStorageMock";
import fetchMock from "jest-fetch-mock";
import { MRData as schedule } from "../testdata/schedule.json";
import { MRData as seasons } from "../testdata/seasons.json";

describe('Jolpica Home Assistant transport', () => {
    const storage = new LocalStorageMock();
    const callWS = jest.fn();
    const hass = {
        services: { rest_command: { formulaone_card_jolpica: {} } },
        callWS
    } as unknown as HomeAssistant;

    beforeEach(() => {
        Object.defineProperty(window, 'localStorage', { value: storage, configurable: true });
        storage.clear();
        callWS.mockReset();
        fetchMock.resetMocks();
    });

    test('requests data and caches it through Home Assistant', async () => {
        callWS.mockResolvedValueOnce({ response: { status: 200, content: { MRData: schedule } } });
        const client = new ErgastClient(undefined, hass);

        expect(await client.GetSchedule(2022)).toEqual(schedule.RaceTable.Races);
        expect(await client.GetSchedule(2022)).toEqual(schedule.RaceTable.Races);
        expect(callWS).toHaveBeenCalledTimes(1);
        expect(callWS).toHaveBeenCalledWith({
            type: 'call_service',
            domain: 'rest_command',
            service: 'formulaone_card_jolpica',
            service_data: { endpoint: '2022.json' },
            return_response: true
        });
        expect(fetchMock).not.toHaveBeenCalled();
    });

    test('passes query strings and parses JSON text', async () => {
        callWS.mockResolvedValueOnce({ response: { status: 200, content: JSON.stringify({ MRData: seasons }) } });
        expect(await new ErgastClient(undefined, hass).GetSeasons()).toEqual(seasons.SeasonTable.Seasons);
        expect(callWS.mock.calls[0][0].service_data.endpoint).toBe('seasons.json?limit=200');
    });

    test.each([
        { status: 403, content: '<html>challenge</html>' },
        { status: 429, content: { MRData: schedule } },
        { status: 200, content: '<html>challenge</html>' },
        { status: 200, content: { message: 'invalid' } },
        { content: { MRData: schedule } }
    ])('rejects invalid upstream response %# without caching', async (response) => {
        callWS.mockResolvedValueOnce({ response });
        await expect(new ErgastClient(undefined, hass).GetSchedule(2022)).rejects.toBeDefined();
        expect(storage.getItem('2022.json')).toBeUndefined();
    });

    test('propagates Home Assistant service errors without caching', async () => {
        callWS.mockRejectedValueOnce(new Error('service unavailable'));
        await expect(new ErgastClient(undefined, hass).GetSchedule(2022)).rejects.toThrow('service unavailable');
        expect(storage.getItem('2022.json')).toBeUndefined();
    });

    test('explicit custom URL takes precedence over Home Assistant', async () => {
        fetchMock.mockResponseOnce(JSON.stringify({ MRData: schedule }));
        await new ErgastClient('https://example.com/f1', hass).GetSchedule(2022);
        expect(fetchMock).toHaveBeenCalledWith('https://example.com/f1/2022.json', expect.anything());
        expect(callWS).not.toHaveBeenCalled();
    });

    test('uses the original browser API when the service is not configured', async () => {
        fetchMock.mockResponseOnce(JSON.stringify({ MRData: schedule }));
        await new ErgastClient(undefined, { services: {} } as HomeAssistant).GetSchedule(2022);
        expect(fetchMock).toHaveBeenCalledWith('https://api.jolpi.ca/ergast/f1/2022.json', expect.anything());
        expect(callWS).not.toHaveBeenCalled();
    });
});

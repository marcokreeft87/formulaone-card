import { createMock } from "ts-auto-mock";
import { HomeAssistant } from "custom-card-helpers";
import FormulaOneCard from "../../src";
import ErgastClient from "../../src/api/ergast-client";
import F1SensorClient from "../../src/api/f1sensor-client";
import ConstructorStandings from "../../src/cards/constructor-standings";
import { F1DataSource, FormulaOneCardConfig } from "../../src/types/formulaone-card-types";

describe('API base URL configuration', () => {
    test.each([F1DataSource.Jolpi, F1DataSource.F1Sensor])('configures Jolpica clients with source %s', (source) => {
        const parent = createMock<FormulaOneCard>({
            config: createMock<FormulaOneCardConfig>({
                source,
                api_base_url: 'https://example.com/ergast/f1/'
            })
        });
        const card = new ConstructorStandings(parent);

        expect(card.resultsClient.baseUrl).toBe('https://example.com/ergast/f1');
        if (source === F1DataSource.F1Sensor) {
            expect(card.client).toBeInstanceOf(F1SensorClient);
        } else {
            expect(card.client).toBeInstanceOf(ErgastClient);
            expect((card.client as ErgastClient).baseUrl).toBe('https://example.com/ergast/f1');
        }
    });

    test.each([F1DataSource.Jolpi, F1DataSource.F1Sensor])('routes Jolpica clients through Home Assistant with source %s', async (source) => {
        const callWS = jest.fn().mockResolvedValue({
            response: { status: 200, content: { MRData: { SeasonTable: { Seasons: [] } } } }
        });
        const hass = {
            services: { rest_command: { formulaone_card_jolpica: {} } },
            callWS
        } as unknown as HomeAssistant;
        const parent = createMock<FormulaOneCard>({
            config: createMock<FormulaOneCardConfig>({ source }),
            _hass: hass
        });
        const card = new ConstructorStandings(parent);
        localStorage.removeItem('seasons.json?limit=200');

        await card.resultsClient.GetSeasons();
        if (source === F1DataSource.Jolpi) {
            localStorage.removeItem('seasons.json?limit=200');
            await (card.client as ErgastClient).GetSeasons();
        }

        expect(callWS).toHaveBeenCalledTimes(source === F1DataSource.Jolpi ? 2 : 1);
    });
});

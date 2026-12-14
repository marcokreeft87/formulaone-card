import { createMock } from "ts-auto-mock";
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
});

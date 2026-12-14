import { getRefreshTime } from '../utils';
import { HomeAssistant } from 'custom-card-helpers';
import { ClientBase, IClient } from './client-base';
import { ConstructorStanding, DriverStanding, Race, RaceTable, Root, Season } from './f1-models';

export default class ErgastClient extends ClientBase implements IClient {

    private static readonly defaultBaseUrl = 'https://api.jolpi.ca/ergast/f1';
    baseUrl: string;

    constructor(baseUrl?: string, private hass?: HomeAssistant) {
      super();
      this.baseUrl = baseUrl?.trim().replace(/\/+$/, '') || ErgastClient.defaultBaseUrl;
      this.useHomeAssistant = !baseUrl?.trim() && !!hass?.services?.rest_command?.formulaone_card_jolpica;
    }

    private useHomeAssistant: boolean;

    protected cacheKey(endpoint: string): string {
      return this.baseUrl === ErgastClient.defaultBaseUrl ? endpoint : `${this.baseUrl}/${endpoint}`;
    }

    protected async fetchData<T>(endpoint: string): Promise<T> {
      if (!this.useHomeAssistant) {
        return super.fetchData<T>(endpoint);
      }

      const result = await this.hass.callWS<{ response: { status: number; content: unknown } }>({
        type: 'call_service',
        domain: 'rest_command',
        service: 'formulaone_card_jolpica',
        service_data: { endpoint },
        return_response: true
      });
      const response = result?.response;
      if (!response || typeof response.status !== 'number' || response.status < 200 || response.status >= 300) {
        throw new Error(`Jolpica request failed (HTTP ${response?.status ?? 'unknown'})`);
      }
      const data = typeof response.content === 'string' ? JSON.parse(response.content) : response.content;
      if (!data || typeof data !== 'object' || !('MRData' in data)) {
        throw new Error('Jolpica returned an invalid response');
      }
      return data as T;
    }

    async GetSchedule(season: number) : Promise<Race[]> {      
      const data = await this.GetData<Root>(`${season}.json`, true, 72);

      return data.MRData.RaceTable.Races;
    }

    async GetLastResult() : Promise<Race> {      
      const refreshCacheHours = getRefreshTime('current/last/results.json');
      const data = await this.GetData<Root>('current/last/results.json', true, refreshCacheHours);
      
      return data.MRData.RaceTable.Races[0];
    }

    async GetDriverStandings() : Promise<DriverStanding[]> {      
      const refreshCacheHours = getRefreshTime('current/driverStandings.json');
      const data = await this.GetData<Root>('current/driverStandings.json', true, refreshCacheHours);

      const standingsLists = data.MRData.StandingsTable.StandingsLists;
      return standingsLists && standingsLists.length > 0 ? standingsLists[0].DriverStandings : [];
    }

    async GetDriverStandingsForSeason(selectedSeason: number | undefined) {
      if (!selectedSeason || selectedSeason === 0) {
        return this.GetDriverStandings();
      }

      const refreshCacheHours = getRefreshTime(`${selectedSeason}/driverStandings.json`);
      const data = await this.GetData<Root>(`${selectedSeason}/driverStandings.json`, true, refreshCacheHours);

      const standingsLists = data.MRData.StandingsTable.StandingsLists;
      return standingsLists && standingsLists.length > 0 ? standingsLists[0].DriverStandings : [];
    }

    async GetConstructorStandings() : Promise<ConstructorStanding[]> {      
      const refreshCacheHours = getRefreshTime('current/constructorStandings.json');
      const data = await this.GetData<Root>('current/constructorStandings.json', true, refreshCacheHours);

      const standingsLists = data.MRData.StandingsTable.StandingsLists;
      return standingsLists && standingsLists.length > 0 ? standingsLists[0].ConstructorStandings : [];
    }

    async GetConstructorStandingsForSeason(selectedSeason: number | undefined) {
      if (!selectedSeason || selectedSeason === 0) {
        return this.GetConstructorStandings();
      }

      const refreshCacheHours = getRefreshTime(`${selectedSeason}/constructorStandings.json`);
      const data = await this.GetData<Root>(`${selectedSeason}/constructorStandings.json`, true, refreshCacheHours);

      const standingsLists = data.MRData.StandingsTable.StandingsLists;
      return standingsLists && standingsLists.length > 0 ? standingsLists[0].ConstructorStandings : [];
    }

    async GetSprintResults(season: number, round: number) : Promise<RaceTable> {
      const data = await this.GetData<Root>(`${season}/${round}/sprint.json`, false, 0);

      return data.MRData.RaceTable;
    }

    async GetQualifyingResults(season: number, round: number) : Promise<RaceTable> {
      const data = await this.GetData<Root>(`${season}/${round}/qualifying.json`, false, 0);

      return data.MRData.RaceTable;
    }
    
    async GetResults(season: number, round: number) : Promise<RaceTable> {      
      const data = await this.GetData<Root>(`${season}/${round}/results.json`, false, 0);

      return data.MRData.RaceTable;
    }

    async GetSeasons() : Promise<Season[]> {
      const data = await this.GetData<Root>('seasons.json?limit=200', true, 72);
      
      return data.MRData.SeasonTable.Seasons;
    }

    async GetSeasonRaces(season: number) : Promise<Race[]> {
      const data = await this.GetData<Root>(`${season}.json`, true, 72);

      return data.MRData.RaceTable.Races;
    }

    async GetLastYearsResults(circuitName: string) : Promise<Race> {
      
      // Get schedule of last year
      const lastYear = new Date().getFullYear() - 1;
      const data = await this.GetData<Root>(`${lastYear}.json`, true, 72);

      // Get the index of the circuit on the schedule of last year
      const raceRound = data.MRData.RaceTable.Races.findIndex((race: Race) => {
        return race.Circuit.circuitName === circuitName;
      }) + 1; 

      // Get the results of the last year race
      const results = await this.GetData<Root>(`${lastYear}/${raceRound}/results.json`, false, 0);

      return results.MRData.RaceTable.Races[0];
    }

    async RefreshCache() {
      await this.GetData<Root>('current.json', true, 0);
      await this.GetData<Root>('current/last/results.json', true, 0);
      await this.GetData<Root>('current/driverStandings.json', true, 0);
      await this.GetData<Root>('current/constructorStandings.json', true, 0);
    }
}
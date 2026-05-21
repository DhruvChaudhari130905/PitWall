const BASE_URL = 'https://api.jolpi.ca/ergast/f1';

export interface ErgastResponse {
  MRData: {
    RaceTable?: {
      season: string;
      Races: Race[];
    };
    StandingsTable?: {
      StandingsLists: StandingsList[];
    };
    DriverTable?: {
      Drivers: Driver[];
    };
    ConstructorTable?: {
      Constructors: Constructor[];
    };
  };
}

export interface Race {
  raceName: string;
  season: string;
  round: string;
  date: string;
  time?: string;
  Circuit: {
    circuitId: string;
    circuitName: string;
    Location: {
      locality: string;
      country: string;
      lat: string;
      long: string;
    };
  };
  Results: RaceResult[];
}

export interface RaceResult {
  position: string;
  positionText: string;
  points: string;
  laps: string;
  status?: string;
  Time?: {
    millis: string;
    time: string;
  };
  FastestLap?: {
    rank: string;
    lap: string;
    Time: {
      time: string;
    };
  };
  Driver: {
    driverId: string;
    permanentNumber: string;
    code: string;
    givenName: string;
    familyName: string;
    dateOfBirth: string;
    nationality: string;
  };
  Constructor: {
    constructorId: string;
    name: string;
    nationality: string;
  };
}

export interface StandingsList {
  season: string;
  round: string;
  DriverStandings: DriverStanding[];
  ConstructorStandings: ConstructorStanding[];
}

export interface DriverStanding {
  position: string;
  positionText: string;
  points: string;
  wins: string;
  Driver: {
    driverId: string;
    code: string;
    givenName: string;
    familyName: string;
    dateOfBirth: string;
    nationality: string;
  };
  Constructors: {
    constructorId: string;
    name: string;
  }[];
}

export interface ConstructorStanding {
  position: string;
  positionText: string;
  points: string;
  wins: string;
  Constructor: {
    constructorId: string;
    name: string;
    nationality: string;
  };
}

export interface Driver {
  driverId: string;
  permanentNumber: string;
  code: string;
  givenName: string;
  familyName: string;
  dateOfBirth: string;
  nationality: string;
}

export interface Constructor {
  constructorId: string;
  name: string;
  nationality: string;
}

export async function fetchRaceResults(year: number = 2025, limit: number = 500): Promise<ErgastResponse> {
  const res = await fetch(`${BASE_URL}/${year}/results.json?limit=${limit}`);
  if (!res.ok) throw new Error('Failed to fetch race results');
  return res.json();
}

export async function fetchDriverStandings(year: number = 2025): Promise<ErgastResponse> {
  const res = await fetch(`${BASE_URL}/${year}/driverStandings.json`);
  if (!res.ok) throw new Error('Failed to fetch driver standings');
  return res.json();
}

export async function fetchConstructorStandings(year: number = 2025): Promise<ErgastResponse> {
  const res = await fetch(`${BASE_URL}/${year}/constructorStandings.json`);
  if (!res.ok) throw new Error('Failed to fetch constructor standings');
  return res.json();
}

export async function fetchSchedule(year: number = 2025): Promise<ErgastResponse> {
  const res = await fetch(`${BASE_URL}/${year}.json?limit=500`);
  if (!res.ok) throw new Error('Failed to fetch schedule');
  return res.json();
}

export async function fetchQualifying(year: number = 2025, round: number = 1): Promise<ErgastResponse> {
  const res = await fetch(`${BASE_URL}/${year}/${round}/qualifying.json`);
  if (!res.ok) throw new Error('Failed to fetch qualifying results');
  return res.json();
}

export async function fetchRaceResultsByRound(year: number = 2025, round: number = 1): Promise<ErgastResponse> {
  const res = await fetch(`${BASE_URL}/${year}/${round}/results.json`);
  if (!res.ok) throw new Error('Failed to fetch race results');
  return res.json();
}

export async function fetchDrivers(year: number = 2025): Promise<ErgastResponse> {
  const res = await fetch(`${BASE_URL}/${year}/drivers.json`);
  if (!res.ok) throw new Error('Failed to fetch drivers');
  return res.json();
}

export async function fetchConstructors(year: number = 2025): Promise<ErgastResponse> {
  const res = await fetch(`${BASE_URL}/${year}/constructors.json`);
  if (!res.ok) throw new Error('Failed to fetch constructors');
  return res.json();
}

export async function fetchDriverInfo(driverId: string): Promise<ErgastResponse> {
  const res = await fetch(`${BASE_URL}/drivers/${driverId}.json`);
  if (!res.ok) throw new Error('Failed to fetch driver info');
  return res.json();
}

export async function fetchConstructorInfo(constructorId: string): Promise<ErgastResponse> {
  const res = await fetch(`${BASE_URL}/constructors/${constructorId}.json`);
  if (!res.ok) throw new Error('Failed to fetch constructor info');
  return res.json();
}

export async function fetchDriverResults(driverId: string, year: number = 2025): Promise<ErgastResponse> {
  const res = await fetch(`${BASE_URL}/${year}/drivers/${driverId}/results.json`);
  if (!res.ok) throw new Error('Failed to fetch driver results');
  return res.json();
}

export async function fetchConstructorResults(constructorId: string, year: number = 2025): Promise<ErgastResponse> {
  const res = await fetch(`${BASE_URL}/${year}/constructors/${constructorId}/results.json`);
  if (!res.ok) throw new Error('Failed to fetch constructor results');
  return res.json();
}
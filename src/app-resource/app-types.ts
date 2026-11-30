export type ITSMPainterSettings = {
    teams: Team[];
    addons: Addons;
    spaces: string[];
}

export type Team = {
    id: number;
    name: string;
    color: string;
    hidden: boolean;
}

export type Addons = {
    keepRemind: boolean;
    remindEach: number;
    darkMode: boolean;
    reloadPageId: number;
    reloadPageEach: number;
}

export type ITSMPainterStateStorage = {
    lastSyncAt: number;
}

export type ThemeState = {
    themeId: number
}
type SetThemeAction = {
    type: string
    id: number
}

const initState: ThemeState = {
    themeId: 1,
}

export const themeReducer = (state: ThemeState = initState, action: SetThemeAction): ThemeState => { // fix any
    switch (action.type) {
        // дописать
        case 'SET_THEME_ID':
            return {...state, themeId: action.id}

        default:
            return state
    }
}

export const changeThemeId = (id: number): SetThemeAction => ({ type: 'SET_THEME_ID', id }) // fix any

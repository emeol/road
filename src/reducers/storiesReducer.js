export default function storiesReducer(state, action) {
    switch (action.type) {
        case 'STORIES_RESET':
            return {
                ...state,
                data: [],
                isLoading: false,
                isError: false,
            };
        case 'STORIES_FETCH_INIT':
            return {
                ...state,
                isLoading: true,
                isError: false,
            };
        case 'STORIES_FETCH_SUCCESS':
            return {
                ...state,
                isLoading: false,
                isError: false,
                data: action.payload,
            };
        case 'STORIES_FETCH_FAILURE':
            return {
                ...state,
                isLoading: false,
                isError: true,
            };
        case 'STORY_ADD':
            return {
                ...state,
                data: [...state.data, action.payload],
            };
        case 'STORY_DELETE':
            return {
                ...state,
                data: state.data.filter((story) => story.id !== action.payload),
            };
        default:
            throw new Error(`Unhandled action type: ${action.type}`);
    }
}
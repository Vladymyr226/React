import { Action } from 'common/interfaces/root';
import { asinFinderActionTypes as T } from '../actions';

const initState: AsinFinder.AsinFinderStore = {
  loading: false,
  error: null,
  data: null,
  amount: 0,
  page: 0,
  limit: 10,
  variations: null,
};

export default (
  state: AsinFinder.AsinFinderStore = initState,
  { type, payload }: Action
): AsinFinder.AsinFinderStore => {
  switch (type) {
    case T.GET_ASINS_LIST:
      return { ...state, loading: true };

    case T.GET_ASINS_LIST_SUCCESS:
      return { ...state, loading: false, data: payload.data, amount: payload.total, variations: payload.variations };

    case T.GET_ASINS_LIST_ERROR:
      return { ...state, loading: false, error: payload };

    case T.CHANGE_LIMIT_ASINS_LIST:
      return { ...state, loading: false, limit: payload };

    case T.CHANGE_PAGE_ASINS_LIST:
      return { ...state, loading: false, page: payload };

    default:
      return state;
  }
};

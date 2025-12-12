import { publishersSettingsActionTypes as T } from './action-types';

const getPublishers = (name?: string) => ({
  type: T.GET_PUBLISHERS,
  payload: { name },
});

const getPublishersSuccess = (publishers: Array<PublishersSettingsModule.Publisher>) => ({
  type: T.GET_PUBLISHERS_SUCCESS,
  payload: publishers,
});

const getPublishersError = (error: Error) => ({
  type: T.GET_PUBLISHERS_ERROR,
  payload: error,
});

const createPublisher = (publisher: PublishersSettingsModule.PublisherForm) => ({
  type: T.CREATE_PUBLISHER,
  payload: publisher,
});

const createPublisherSuccess = () => ({
  type: T.CREATE_PUBLISHER_SUCCESS,
});

const createPublisherError = (error: Error) => ({
  type: T.CREATE_PUBLISHER_ERROR,
  payload: error,
});

const editPublisher = (publisher: PublishersSettingsModule.PublisherForm, id: number) => ({
  type: T.EDIT_PUBLISHER,
  payload: { publisher, id },
});

const editPublisherSuccess = () => ({
  type: T.EDIT_PUBLISHER_SUCCESS,
});

const editPublisherError = (error: Error) => ({
  type: T.EDIT_PUBLISHER_ERROR,
  payload: error,
});

const deletePublisher = (id: number) => ({
  type: T.DELETE_PUBLISHER,
  payload: id,
});

const deletePublisherSuccess = () => ({
  type: T.DELETE_PUBLISHER_SUCCESS,
});

const deletePublisherError = (error: Error) => ({
  type: T.DELETE_PUBLISHER_ERROR,
  payload: error,
});

export const publishersSettingsActions = {
  getPublishers,
  getPublishersSuccess,
  getPublishersError,
  createPublisher,
  createPublisherSuccess,
  createPublisherError,
  editPublisher,
  editPublisherSuccess,
  editPublisherError,
  deletePublisher,
  deletePublisherSuccess,
  deletePublisherError,
};

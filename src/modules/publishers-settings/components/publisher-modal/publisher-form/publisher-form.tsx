import { ReactElement } from 'react';
import { Formik } from 'formik';
import { useDispatch } from 'react-redux';
import { publishersSettingsActions } from 'modules/publishers-settings/store/actions';
import { PublisherFormContent } from 'modules/publishers-settings/components/publisher-modal/publisher-form-content';
import { PublisherAction } from 'modules/publishers-settings/components/publisher-modal/publisher-modal';

const getInitialValues = (publisher?: PublishersSettingsModule.Publisher): PublishersSettingsModule.PublisherForm => ({
  name: publisher?.name ?? '',
  domain: publisher?.domain ?? '',
  timezone: 'America/Los_Angeles',
  is_amazon_attribution: false,
});

interface Props {
  publisher?: PublishersSettingsModule.Publisher;
  action: PublisherAction;
  handleModalClose: () => void;
  isModalOpen: boolean;
}

export function PublisherForm({ publisher, action, handleModalClose, isModalOpen }: Props): ReactElement {
  const dispatch = useDispatch();

  const handleSubmit = (values: PublishersSettingsModule.PublisherForm) => {
    switch (action) {
      case PublisherAction.create:
        dispatch(publishersSettingsActions.createPublisher(values));
        break;
      case PublisherAction.edit:
        dispatch(publishersSettingsActions.editPublisher(values, publisher.id));
        break;
      default:
        break;
    }
    handleModalClose();
  };

  return (
    <Formik initialValues={getInitialValues(publisher)} onSubmit={handleSubmit}>
      <PublisherFormContent handleModalClose={handleModalClose} isModalOpen={isModalOpen} />
    </Formik>
  );
}

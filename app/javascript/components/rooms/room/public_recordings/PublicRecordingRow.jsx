// BigBlueButton open source conferencing system - http://www.bigbluebutton.org/.
//
// Copyright (c) 2022 BigBlueButton Inc. and by respective authors (see below).
//
// This program is free software; you can redistribute it and/or modify it under the
// terms of the GNU Lesser General Public License as published by the Free Software
// Foundation; either version 3.0 of the License, or (at your option) any later
// version.
//
// Greenlight is distributed in the hope that it will be useful, but WITHOUT ANY
// WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A
// PARTICULAR PURPOSE. See the GNU Lesser General Public License for more details.
//
// You should have received a copy of the GNU Lesser General Public License along
// with Greenlight; if not, see <http://www.gnu.org/licenses/>.

import React from 'react';
import { VideoCameraIcon } from '@heroicons/react/24/outline';
import PropTypes from 'prop-types';
import { Stack } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../../../contexts/auth/AuthProvider';
import { localizeDateTimeString } from '../../../../helpers/DateTimeHelper';
import RecordingFormats from '../../../recordings/RecordingFormats';

// TODO: Amir - Refactor this.
export default function PublicRecordingRow({
  recording,
}) {
  const { t } = useTranslation();

  const currentUser = useAuth();

  const localizedTime = localizeDateTimeString(recording?.recorded_at, currentUser?.language);
  const formats = recording.formats.sort(
    (a, b) => (a.recording_type.toLowerCase() > b.recording_type.toLowerCase() ? 1 : -1),
  );

  return (
    <tr key={recording.id} className="align-middle text-muted border border-2">
      <td className="border-end-0 text-dark">
        <Stack direction="horizontal" className="py-2">
          <div className="recording-icon-circle rounded-circle me-3 d-flex justify-content-center">
            <VideoCameraIcon className="hi-s text-brand" />
          </div>
          <Stack>
            <strong> {recording.name} </strong>
            <span className="small text-muted"> {localizedTime} </span>
          </Stack>
        </Stack>
      </td>
      <td className="border-0" data-label={t('recording.length')}> {t('recording.length_in_minutes', { recording })} </td>
      <td className="border-0" data-label={t('recording.formats')}>
        <RecordingFormats recordId={recording.record_id} formats={formats} />
      </td>
    </tr>
  );
}

PublicRecordingRow.propTypes = {
  recording: PropTypes.shape({
    id: PropTypes.string.isRequired,
    record_id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    length: PropTypes.number.isRequired,
    formats: PropTypes.arrayOf(PropTypes.shape({
      url: PropTypes.string.isRequired,
      recording_type: PropTypes.string.isRequired,
    })),
    recorded_at: PropTypes.string.isRequired,
  }).isRequired,
};

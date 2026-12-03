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
import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';
import { ClipboardDocumentIcon } from '@heroicons/react/24/outline';
import useRedirectRecordingUrl from '../../hooks/mutations/recordings/useRedirectRecordingUrl';
import useCopyRecordingUrl from '../../hooks/mutations/recordings/useCopyRecordingUrl';

// One pill per playback format: the name opens the recording in that format,
// the clipboard icon copies that format's link so it can be shared.
export default function RecordingFormats({ recordId, formats }) {
  const { t } = useTranslation();
  const redirectRecordingUrl = useRedirectRecordingUrl();
  const copyRecordingUrl = useCopyRecordingUrl();

  return formats.map((format) => {
    const type = format.recording_type;

    return (
      <span
        key={`${type}-${recordId}`}
        className={`recording-format-pill d-inline-flex align-items-center rounded-pill me-1 mt-1 btn-format-${type.toLowerCase()}`}
      >
        <button
          type="button"
          className="recording-format-open"
          onClick={() => redirectRecordingUrl.mutate({ record_id: recordId, format: type })}
        >
          {type}
        </button>
        <button
          type="button"
          className="recording-format-copy"
          title={t('recording.copy_format_url', { format: type })}
          aria-label={t('recording.copy_format_url', { format: type })}
          disabled={copyRecordingUrl.isLoading}
          onClick={() => copyRecordingUrl.mutate({ record_id: recordId, format: type })}
        >
          <ClipboardDocumentIcon className="hi-xs" aria-hidden="true" />
        </button>
      </span>
    );
  });
}

RecordingFormats.propTypes = {
  recordId: PropTypes.string.isRequired,
  formats: PropTypes.arrayOf(PropTypes.shape({
    url: PropTypes.string.isRequired,
    recording_type: PropTypes.string.isRequired,
  })).isRequired,
};

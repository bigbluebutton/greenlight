# BigBlueButton open source conferencing system - http://www.bigbluebutton.org/.
#
# Copyright (c) 2022 BigBlueButton Inc. and by respective authors (see below).
#
# This program is free software; you can redistribute it and/or modify it under the
# terms of the GNU Lesser General Public License as published by the Free Software
# Foundation; either version 3.0 of the License, or (at your option) any later
# version.
#
# Greenlight is distributed in the hope that it will be useful, but WITHOUT ANY
# WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A
# PARTICULAR PURPOSE. See the GNU Lesser General Public License for more details.
#
# You should have received a copy of the GNU Lesser General Public License along
# with Greenlight; if not, see <http://www.gnu.org/licenses/>.

# frozen_string_literal: true

class AddNotifyRecordingReadyOption < ActiveRecord::Migration[7.2]
  def up
    meeting_option = MeetingOption.find_or_create_by!(name: 'glNotifyRecordingReady') { |option| option.default_value = 'false' }

    ['greenlight', *Tenant.pluck(:name)].each do |provider|
      RoomsConfiguration.create_with(value: 'optional').find_or_create_by!(meeting_option:, provider:)
    end

    # Rooms only get their options on creation, so the existing ones need to be backfilled
    Room.where.not(id: RoomMeetingOption.where(meeting_option:).select(:room_id)).in_batches do |batch|
      options = batch.pluck(:id).map { |room_id| { room_id:, meeting_option_id: meeting_option.id, value: 'false' } }
      RoomMeetingOption.insert_all!(options) if options.any? # rubocop:disable Rails/SkipsModelValidations
    end
  end

  def down
    meeting_option = MeetingOption.find_by(name: 'glNotifyRecordingReady')
    return unless meeting_option

    RoomMeetingOption.where(meeting_option:).delete_all
    RoomsConfiguration.where(meeting_option:).delete_all
    meeting_option.destroy!
  end
end

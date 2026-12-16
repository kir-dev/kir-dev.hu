import * as migration_20261126_191503_init from './20261126_191503_init';
import * as migration_20261128_001518_drop_sanity_ids from './20261128_001518_drop_sanity_ids';
import * as migration_20261216_140726_add_reset_password_requested_at from './20261216_140726_add_reset_password_requested_at';
import * as migration_20261216_160254_add_media_cloud_storage_columns from './20261216_160254_add_media_cloud_storage_columns';

export const migrations = [
  {
    up: migration_20261126_191503_init.up,
    down: migration_20261126_191503_init.down,
    name: '20261126_191503_init',
  },
  {
    up: migration_20261128_001518_drop_sanity_ids.up,
    down: migration_20261128_001518_drop_sanity_ids.down,
    name: '20261128_001518_drop_sanity_ids',
  },
  {
    up: migration_20261216_140726_add_reset_password_requested_at.up,
    down: migration_20261216_140726_add_reset_password_requested_at.down,
    name: '20261216_140726_add_reset_password_requested_at',
  },
  {
    up: migration_20261216_160254_add_media_cloud_storage_columns.up,
    down: migration_20261216_160254_add_media_cloud_storage_columns.down,
    name: '20261216_160254_add_media_cloud_storage_columns'
  },
];

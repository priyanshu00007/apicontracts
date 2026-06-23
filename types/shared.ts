  export interface Bunker {
  id: number;
  name: string;
  location: string | null;
  capacity: number;
  status: 'active' | 'inactive' | 'maintenance';
  created_at: string;
  updated_at: string;
}

export interface CreateBunker {
  name: string;
  location?: string | null;
  capacity?: number;
  status?: 'active' | 'inactive' | 'maintenance';
}

export interface UpdateBunker {
  name?: string;
  location?: string | null;
  capacity?: number;
  status?: 'active' | 'inactive' | 'maintenance';
}

export interface Projector {
  id: number;
  name: string;
  model: string | null;
  serial_number: string | null;
  status: 'online' | 'offline' | 'maintenance' | 'error';
  bunker_id: number | null;
  ip_address: string | null;
  lamp_hours: number;
  created_at: string;
  updated_at: string;
}


export interface CreateProjector {
  name: string;
  model?: string | null;
  serial_number?: string | null;
  bunker_id?: number | null;
  ip_address?: string | null;
  lamp_hours?: number;
}

export interface UpdateProjector {
  name?: string;
  model?: string | null;
  serial_number?: string | null;
  status?: 'online' | 'offline' | 'maintenance' | 'error';
  bunker_id?: number | null;
  ip_address?: string | null;
  lamp_hours?: number;
}


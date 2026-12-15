/**
 * Copyright (c) 2025, WSO2 LLC. (https://www.wso2.com).
 *
 * WSO2 LLC. licenses this file to you under the Apache License,
 * Version 2.0 (the "License"); you may not use this file except
 * in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied. See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Box,
  Typography,
  Paper,
  Button,
  SearchBar,
  Chip,
  Divider,
  Stack,
  IconButton,
  Tooltip,
  Slider,
  Switch,
  TextField,
  FormControlLabel,
} from '@wso2/oxygen-ui';
import { expect } from 'storybook/test';
import lucideReactPkg from 'lucide-react/package.json';
import lucideTags from 'lucide-static/tags.json';
import * as OxygenIcons from '@wso2/oxygen-ui-icons-react';
import * as LucideIcons from 'lucide-react';
import {
  Home,
  Settings,
  Search,
  Mail,
  Bell,
  Download,
  Upload,
  Edit,
  Trash2,
  Save,
  Share2,
  Copy,
  Check,
  X,
  ChevronRight,
  ChevronLeft,
  Menu,
  MoreVertical,
  Star,
  MessageSquare,
  Send,
  Phone,
  Video,
  Database,
  Server,
  Code,
  Terminal,
  GitBranch,
  AlertCircle,
  AlertTriangle,
  Info,
  CheckCircle,
  XCircle,
  RotateCcw,
} from '@wso2/oxygen-ui-icons-react';
import customKeywords from './icon-keywords.json';

const meta: Meta = {
  title: 'Utils/Icons',
  parameters: {
    docs: {
      description: {
        component:
          'Oxygen UI Icons React is a comprehensive icon library built on top of Lucide Icons. ' +
          'It provides a wide range of beautifully crafted, consistent icons for your React applications. ' +
          'All icons are tree-shakeable and optimized for performance.\n\n' +
          '**Installation:**\n```bash\nnpm install @wso2/oxygen-ui-icons-react\n```\n\n' +
          '**Usage:**\n```tsx\nimport { Home, User, Settings } from "@wso2/oxygen-ui-icons-react";\n\n' +
          '<Home size={24} color="primary" />\n```\n\n' +
          'Use the **Icon Gallery** story below to search all icons by name or tags ' +
          '(for example, searching `logout` finds `LogOut`). ' +
          'Preview a color and size in the customizer, and select an icon to copy its import, JSX or SVG. ' +
          'You can also browse the full Lucide set at [lucide.dev/icons](https://lucide.dev/icons/).',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

type IconComponent = React.ComponentType<{
  size?: number;
  color?: string;
  strokeWidth?: number;
  absoluteStrokeWidth?: boolean;
}>;

/** Where an icon comes from: drawn for Oxygen UI, or re-exported from lucide-react. */
type IconSource = 'oxygen' | 'lucide';

type IconEntry = {
  Icon: IconComponent;
  name: string;
  tags: string[];
  source: IconSource;
};

type CopyTarget = 'import' | 'jsx' | 'svg';
type CopyStatus = { target: CopyTarget; ok: boolean } | null;

type Customization = {
  color: string;
  size: number;
  absoluteStrokeWidth: boolean;
};

const DEFAULT_CUSTOMIZATION: Customization = {
  color: 'currentColor',
  size: 24,
  absoluteStrokeWidth: false,
};

const NON_ICON_EXPORTS = new Set([
  'Icon',
  'createLucideIcon',
  'icons',
  'default',
  'LucideProvider',
  'DynamicIcon',
]);

function kebabToPascal(kebab: string): string {
  return kebab
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function normalizeForSearch(value: string): string {
  return value.toLowerCase().replace(/[-_\s]/g, '');
}

function buildTagMap(): Record<string, string[]> {
  const map: Record<string, string[]> = {};

  for (const [kebabName, tags] of Object.entries(lucideTags as Record<string, string[]>)) {
    map[kebabToPascal(kebabName)] = tags;
  }

  for (const [name, tags] of Object.entries(customKeywords as Record<string, string[]>)) {
    map[name] = [...new Set([...(map[name] ?? []), ...tags])];
  }

  return map;
}

const tagMap = buildTagMap();

function buildIconCatalog(): IconEntry[] {
  return Object.entries(OxygenIcons)
    .filter(([name, value]) => {
      if (!/^[A-Z]/.test(name)) return false;
      if (name.endsWith('Icon')) return false;
      if (NON_ICON_EXPORTS.has(name)) return false;
      return typeof value === 'function' || (typeof value === 'object' && value !== null);
    })
    .map(([name, Icon]) => ({
      Icon: Icon as IconComponent,
      name,
      tags: tagMap[name] ?? [],
      // Compare the components, not only the names: Oxygen UI replaces some Lucide icons, such as Lambda.
      source: ((LucideIcons as Record<string, unknown>)[name] === Icon ? 'lucide' : 'oxygen') as IconSource,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

const iconCatalog = buildIconCatalog();
const oxygenIcons = iconCatalog.filter((entry) => entry.source === 'oxygen');
const lucideIcons = iconCatalog.filter((entry) => entry.source === 'lucide');

/** Square tiles of at least this size, like the lucide.dev grid. */
const MIN_TILE_PX = 56;
const GAP_PX = 8;
const OVERSCAN_ROWS = 3;

function jsxSnippet(name: string, custom: Customization): string {
  const props: string[] = [];
  if (custom.size !== DEFAULT_CUSTOMIZATION.size) props.push(`size={${custom.size}}`);
  if (custom.color !== DEFAULT_CUSTOMIZATION.color) props.push(`color="${custom.color}"`);
  if (custom.absoluteStrokeWidth) props.push('absoluteStrokeWidth');
  return `<${name}${props.length ? ` ${props.join(' ')}` : ''} />`;
}

/** A one-line customizer that sits next to the search bar, so the grid keeps the full width. */
function Customizer({
  value,
  onChange,
}: {
  value: Customization;
  onChange: (next: Customization) => void;
}) {
  const isDefault =
    value.color === DEFAULT_CUSTOMIZATION.color &&
    value.size === DEFAULT_CUSTOMIZATION.size &&
    value.absoluteStrokeWidth === DEFAULT_CUSTOMIZATION.absoluteStrokeWidth;

  return (
    <Stack
      direction="row"
      spacing={2}
      useFlexGap
      role="group"
      aria-label="Customizer"
      sx={{
        alignItems: 'center',
        flexWrap: 'wrap',
        flexShrink: 0,
        px: 1.5,
        py: 0.5,
        minHeight: 40,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
      }}
    >
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Color
        </Typography>
        <Box
          component="input"
          type="color"
          aria-label="Pick icon color"
          value={/^#[0-9a-f]{6}$/i.test(value.color) ? value.color : '#000000'}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => onChange({ ...value, color: event.target.value })}
          sx={{
            width: 24,
            height: 24,
            p: 0,
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 1,
            bgcolor: 'transparent',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        />
        <TextField
          size="small"
          value={value.color}
          onChange={(event) => onChange({ ...value, color: event.target.value })}
          slotProps={{ htmlInput: { 'aria-label': 'Icon color', spellCheck: false } }}
          sx={{ width: 120, '& input': { fontFamily: 'monospace', fontSize: '0.75rem', py: 0.5 } }}
        />
      </Stack>

      <Divider orientation="vertical" flexItem />

      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', width: 200 }}>
        <Typography variant="body2" color="text.secondary">
          Size
        </Typography>
        <Slider
          size="small"
          min={16}
          max={48}
          step={4}
          value={value.size}
          onChange={(_, next) => onChange({ ...value, size: next as number })}
          aria-label="Size"
          sx={{ flex: 1 }}
        />
        <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'monospace', width: 32 }}>
          {value.size}px
        </Typography>
      </Stack>

      <Divider orientation="vertical" flexItem />

      <FormControlLabel
        sx={{ m: 0, gap: 1 }}
        label={
          <Typography variant="body2" color="text.secondary">
            Absolute stroke
          </Typography>
        }
        control={
          <Switch
            size="small"
            checked={value.absoluteStrokeWidth}
            onChange={(event) => onChange({ ...value, absoluteStrokeWidth: event.target.checked })}
          />
        }
      />

      <Tooltip title="Reset">
        <span>
          <IconButton
            size="small"
            aria-label="Reset customizer"
            disabled={isDefault}
            onClick={() => onChange(DEFAULT_CUSTOMIZATION)}
          >
            <RotateCcw size={16} />
          </IconButton>
        </span>
      </Tooltip>
    </Stack>
  );
}

function IconDetails({
  entry,
  custom,
  onClose,
}: {
  entry: IconEntry;
  custom: Customization;
  onClose: () => void;
}) {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const { Icon, name, tags } = entry;

  useEffect(() => setCopyStatus(null), [name]);

  const copy = async (target: CopyTarget) => {
    let text = '';
    if (target === 'import') text = `import { ${name} } from '@wso2/oxygen-ui-icons-react';`;
    if (target === 'jsx') text = jsxSnippet(name, custom);
    if (target === 'svg') text = previewRef.current?.querySelector('svg')?.outerHTML ?? '';
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus({ target, ok: true });
    } catch {
      setCopyStatus({ target, ok: false });
    }
    window.setTimeout(() => setCopyStatus(null), 2000);
  };

  const copyButton = (target: CopyTarget, label: string) => {
    const status = copyStatus?.target === target ? copyStatus : null;
    return (
      <Button
        size="small"
        variant={target === 'import' ? 'contained' : 'outlined'}
        color={status && !status.ok ? 'error' : 'primary'}
        startIcon={status ? status.ok ? <Check size={16} /> : <X size={16} /> : <Copy size={16} />}
        onClick={() => copy(target)}
      >
        {status ? (status.ok ? 'Copied' : 'Copy failed') : label}
      </Button>
    );
  };

  return (
    <Paper
      variant="outlined"
      role="region"
      aria-label={`${name} details`}
      sx={{ mt: 2, p: 2, borderRadius: 2, display: 'flex', gap: 3, flexWrap: 'wrap', alignItems: 'flex-start' }}
    >
      <Box
        ref={previewRef}
        sx={{
          width: 128,
          height: 128,
          flexShrink: 0,
          display: 'grid',
          placeItems: 'center',
          borderRadius: 2,
          border: '1px solid',
          borderColor: 'divider',
          // A faint 24-unit pixel grid behind the preview, as on lucide.dev
          backgroundImage: (theme) =>
            `linear-gradient(${theme.palette.divider} 1px, transparent 1px), linear-gradient(90deg, ${theme.palette.divider} 1px, transparent 1px)`,
          backgroundSize: '16px 16px',
          backgroundPosition: '-1px -1px',
        }}
      >
        <Icon
          size={96}
          color={custom.color}
          absoluteStrokeWidth={custom.absoluteStrokeWidth}
        />
      </Box>

      <Box sx={{ flex: 1, minWidth: 240 }}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Typography variant="h6" component="h3">
            {name}
          </Typography>
          <IconButton size="small" aria-label="Close details" onClick={onClose}>
            <X size={18} />
          </IconButton>
        </Stack>

        {tags.length > 0 ? (
          <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: 'wrap', my: 1.5 }}>
            {tags.map((tag) => (
              <Chip key={tag} label={tag} size="small" variant="outlined" />
            ))}
          </Stack>
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ my: 1.5 }}>
            No tags for this icon.
          </Typography>
        )}

        <Box
          component="code"
          sx={{
            display: 'block',
            p: 1.25,
            mb: 1.5,
            borderRadius: 1,
            bgcolor: 'action.hover',
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            wordBreak: 'break-all',
          }}
        >
          {jsxSnippet(name, custom)}
        </Box>

        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {copyButton('import', 'Copy import')}
          {copyButton('jsx', 'Copy JSX')}
          {copyButton('svg', 'Copy SVG')}
        </Stack>
      </Box>
    </Paper>
  );
}

function IconTile({
  entry,
  custom,
  selected,
  onSelect,
  style,
}: {
  entry: IconEntry;
  custom: Customization;
  selected: boolean;
  onSelect: (entry: IconEntry) => void;
  style?: React.CSSProperties;
}) {
  const { Icon, name } = entry;
  return (
    <Tooltip title={name} placement="top" disableInteractive enterDelay={300}>
      <Box
        component="button"
        type="button"
        aria-label={name}
        aria-pressed={selected}
        onClick={() => onSelect(entry)}
        style={style}
        sx={{
          display: 'grid',
          placeItems: 'center',
          aspectRatio: '1',
          p: 0,
          border: '1px solid',
          borderColor: selected ? 'primary.main' : 'divider',
          borderRadius: 2,
          bgcolor: selected ? 'action.selected' : 'transparent',
          color: 'text.primary',
          cursor: 'pointer',
          transition: 'border-color 0.15s, background-color 0.15s',
          '&:hover': { bgcolor: 'action.hover', borderColor: 'text.secondary' },
          '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2 },
        }}
      >
        <Icon size={custom.size} color={custom.color} absoluteStrokeWidth={custom.absoluteStrokeWidth} />
      </Box>
    </Tooltip>
  );
}

function SectionHeader({ id, title, count, description }: { id: string; title: string; count: number; description: string }) {
  return (
    <Box sx={{ mb: 1.5 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Typography id={id} variant="subtitle1" component="h3" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Chip label={count} size="small" />
      </Stack>
      <Typography variant="caption" color="text.secondary">
        {description}
      </Typography>
    </Box>
  );
}

function filterIcons(icons: IconEntry[], query: string): IconEntry[] {
  const trimmed = query.trim();
  if (!trimmed) return icons;

  const lower = trimmed.toLowerCase();
  const normalized = normalizeForSearch(trimmed);

  return icons.filter(({ name, tags }) => {
    if (name.toLowerCase().includes(lower)) return true;
    if (normalizeForSearch(name).includes(normalized)) return true;
    return tags.some((tag) => tag.toLowerCase().includes(lower) || normalizeForSearch(tag).includes(normalized));
  });
}

function IconGalleryContent() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [selected, setSelected] = useState<IconEntry | null>(null);
  const [custom, setCustom] = useState<Customization>(DEFAULT_CUSTOMIZATION);
  const [containerWidth, setContainerWidth] = useState(0);
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const filteredOxygen = useMemo(() => filterIcons(oxygenIcons, deferredQuery), [deferredQuery]);
  const filteredLucide = useMemo(() => filterIcons(lucideIcons, deferredQuery), [deferredQuery]);
  const hasLucideMatches = filteredLucide.length > 0;

  useEffect(() => {
    setScrollTop(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [deferredQuery]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return undefined;

    const updateSize = () => {
      setContainerWidth(el.clientWidth);
      setViewportHeight(el.clientHeight);
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasLucideMatches]);

  // As many square tiles as fit, stretched to fill the row.
  const width = containerWidth || 960;
  const columnCount = Math.max(1, Math.floor((width + GAP_PX) / (MIN_TILE_PX + GAP_PX)));
  const tileSize = (width - GAP_PX * (columnCount - 1)) / columnCount;
  const rowHeight = tileSize + GAP_PX;
  const rowCount = Math.ceil(filteredLucide.length / columnCount);
  const totalHeight = Math.max(0, rowCount * rowHeight - GAP_PX);

  const startRow = Math.max(0, Math.floor(scrollTop / rowHeight) - OVERSCAN_ROWS);
  const endRow = Math.min(rowCount, Math.ceil((scrollTop + viewportHeight) / rowHeight) + OVERSCAN_ROWS);

  const visibleCells = useMemo(() => {
    const cells: { entry: IconEntry; row: number; col: number }[] = [];
    for (let row = startRow; row < endRow; row += 1) {
      for (let col = 0; col < columnCount; col += 1) {
        const index = row * columnCount + col;
        if (index >= filteredLucide.length) break;
        cells.push({ entry: filteredLucide[index], row, col });
      }
    }
    return cells;
  }, [startRow, endRow, columnCount, filteredLucide]);

  const toggle = (entry: IconEntry) => setSelected(selected?.name === entry.name ? null : entry);
  const details = (source: IconSource) =>
    selected?.source === source && (
      <IconDetails entry={selected} custom={custom} onClose={() => setSelected(null)} />
    );

  const trimmedQuery = deferredQuery.trim();
  const matchCount = filteredOxygen.length + filteredLucide.length;

  return (
    <Box>
      <Box sx={{ minWidth: 0 }}>
        <Stack direction={{ xs: 'column', lg: 'row' }} spacing={1.5} sx={{ alignItems: { lg: 'center' } }}>
          <SearchBar
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${iconCatalog.length.toLocaleString()} icons…`}
            fullWidth
            sx={{ flex: 1, minWidth: 0 }}
          />
          <Customizer value={custom} onChange={setCustom} />
        </Stack>
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, mb: 3, display: 'block' }}>
          {trimmedQuery
            ? `${matchCount} of ${iconCatalog.length} icons match “${trimmedQuery}”`
            : 'Search by name or tag, such as "logout" for LogOut. Select an icon to copy it.'}
        </Typography>

        {matchCount === 0 && (
          <Box sx={{ py: 8, textAlign: 'center' }}>
            <Typography variant="body1" color="text.secondary">
              No icons match &ldquo;{query.trim()}&rdquo;. Try a different name or tag.
            </Typography>
          </Box>
        )}

        {filteredOxygen.length > 0 && (
          <Box component="section" aria-labelledby="icons-oxygen" sx={{ mb: 4 }}>
            <SectionHeader
              id="icons-oxygen"
              title="Oxygen UI icons"
              count={filteredOxygen.length}
              description="Brand and product icons drawn for Oxygen UI, in the same style as Lucide."
            />
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: `repeat(auto-fill, minmax(${MIN_TILE_PX}px, 1fr))`,
                gap: `${GAP_PX}px`,
              }}
            >
              {filteredOxygen.map((entry) => (
                <IconTile
                  key={entry.name}
                  entry={entry}
                  custom={custom}
                  selected={selected?.name === entry.name}
                  onSelect={toggle}
                />
              ))}
            </Box>
            {details('oxygen')}
          </Box>
        )}

        {hasLucideMatches && (
          <Box component="section" aria-labelledby="icons-lucide">
            <SectionHeader
              id="icons-lucide"
              title="Lucide icons"
              count={filteredLucide.length}
              description={`From lucide-react v${lucideReactPkg.version}, re-exported by @wso2/oxygen-ui-icons-react.`}
            />
            <Box
              ref={scrollContainerRef}
              onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
              sx={{ maxHeight: '60vh', minHeight: Math.min(320, totalHeight), overflow: 'auto' }}
            >
              <Box sx={{ position: 'relative', height: totalHeight, width: '100%' }}>
                {visibleCells.map(({ entry, row, col }) => (
                  <IconTile
                    key={entry.name}
                    entry={entry}
                    custom={custom}
                    selected={selected?.name === entry.name}
                    onSelect={toggle}
                    style={{
                      position: 'absolute',
                      top: row * rowHeight,
                      left: col * (tileSize + GAP_PX),
                      width: tileSize,
                      height: tileSize,
                    }}
                  />
                ))}
              </Box>
            </Box>
            {details('lucide')}
          </Box>
        )}
      </Box>
    </Box>
  );
}

/**
 * Search the icons, adjust color and size in the customizer, and select one to copy its import, JSX or SVG.
 * Oxygen UI's own icons are listed apart from the Lucide set.
 */
export const IconGallery: Story = {
  parameters: { layout: 'padded' },
  render: () => <IconGalleryContent />,
  play: async ({ canvas, userEvent }) => {
    const oxygenSection = canvas.getByRole('region', { name: 'Oxygen UI icons' });
    await expect(oxygenSection).toBeVisible();
    await expect(canvas.getByRole('region', { name: 'Lucide icons' })).toBeVisible();
    // Oxygen UI's own icons, including Lambda, which replaces Lucide's icon of the same name
    await expect(oxygenSection).toContainElement(canvas.getByRole('button', { name: 'GitHub' }));
    await expect(oxygenSection).toContainElement(canvas.getByRole('button', { name: 'Lambda' }));

    await userEvent.type(canvas.getByPlaceholderText(/^Search .* icons…$/), 'logout');
    const logOut = await canvas.findByRole('button', { name: 'LogOut' });
    await expect(canvas.getByRole('region', { name: 'Lucide icons' })).toContainElement(logOut);
    await userEvent.click(logOut);
    const details = await canvas.findByRole('region', { name: 'LogOut details' });
    await expect(details).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Copy import' })).toBeVisible();
    await expect(canvas.getByText('<LogOut />')).toBeVisible();
  },
};

export const IconSizes: Story = {
  render: () => (
    <Box sx={{ display: 'flex', gap: 3, alignItems: 'flex-end' }}>
      <Box sx={{ textAlign: 'center' }}>
        <Home size={16} />
        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
          16px
        </Typography>
      </Box>
      <Box sx={{ textAlign: 'center' }}>
        <Home size={24} />
        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
          24px (default)
        </Typography>
      </Box>
      <Box sx={{ textAlign: 'center' }}>
        <Home size={32} />
        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
          32px
        </Typography>
      </Box>
      <Box sx={{ textAlign: 'center' }}>
        <Home size={48} />
        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
          48px
        </Typography>
      </Box>
      <Box sx={{ textAlign: 'center' }}>
        <Home size={64} />
        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
          64px
        </Typography>
      </Box>
    </Box>
  ),
};

export const IconColors: Story = {
  render: () => (
    <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', alignItems: 'center' }}>
      <Box sx={{ textAlign: 'center' }}>
        <Star size={32} color="currentColor" />
        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
          Current Color
        </Typography>
      </Box>
      <Box sx={{ textAlign: 'center' }}>
        <Star size={32} color="#ff7400" />
        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
          Custom Hex
        </Typography>
      </Box>
      <Box sx={{ textAlign: 'center' }}>
        <Star size={32} color="rgb(74, 41, 165)" />
        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
          RGB
        </Typography>
      </Box>
      <Box sx={{ textAlign: 'center', color: 'error.main' }}>
        <Star size={32} />
        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
          Inherit (Error)
        </Typography>
      </Box>
      <Box sx={{ textAlign: 'center', color: 'success.main' }}>
        <Star size={32} />
        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
          Inherit (Success)
        </Typography>
      </Box>
    </Box>
  ),
};

export const IconStrokeWidth: Story = {
  render: () => (
    <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
      <Box sx={{ textAlign: 'center' }}>
        <Settings size={32} strokeWidth={1} />
        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
          Thin (1)
        </Typography>
      </Box>
      <Box sx={{ textAlign: 'center' }}>
        <Settings size={32} strokeWidth={1.5} />
        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
          Light (1.5)
        </Typography>
      </Box>
      <Box sx={{ textAlign: 'center' }}>
        <Settings size={32} strokeWidth={2} />
        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
          Regular (2)
        </Typography>
      </Box>
      <Box sx={{ textAlign: 'center' }}>
        <Settings size={32} strokeWidth={2.5} />
        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
          Medium (2.5)
        </Typography>
      </Box>
      <Box sx={{ textAlign: 'center' }}>
        <Settings size={32} strokeWidth={3} />
        <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
          Bold (3)
        </Typography>
      </Box>
    </Box>
  ),
};

export const IconCategories: Story = {
  render: () => (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Box>
        <Typography variant="h6" gutterBottom>
          Navigation & UI
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Home size={24} />
          <Menu size={24} />
          <Search size={24} />
          <Settings size={24} />
          <MoreVertical size={24} />
          <ChevronRight size={24} />
          <ChevronLeft size={24} />
        </Box>
      </Box>

      <Box>
        <Typography variant="h6" gutterBottom>
          Communication
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Mail size={24} />
          <MessageSquare size={24} />
          <Phone size={24} />
          <Video size={24} />
          <Send size={24} />
          <Bell size={24} />
        </Box>
      </Box>

      <Box>
        <Typography variant="h6" gutterBottom>
          Actions
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Edit size={24} />
          <Trash2 size={24} />
          <Save size={24} />
          <Download size={24} />
          <Upload size={24} />
          <Copy size={24} />
          <Share2 size={24} />
        </Box>
      </Box>

      <Box>
        <Typography variant="h6" gutterBottom>
          Status & Alerts
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Check size={24} />
          <X size={24} />
          <AlertCircle size={24} />
          <AlertTriangle size={24} />
          <Info size={24} />
          <CheckCircle size={24} />
          <XCircle size={24} />
        </Box>
      </Box>

      <Box>
        <Typography variant="h6" gutterBottom>
          Development
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Code size={24} />
          <Terminal size={24} />
          <GitBranch size={24} />
          <Database size={24} />
          <Server size={24} />
        </Box>
      </Box>
    </Box>
  ),
};

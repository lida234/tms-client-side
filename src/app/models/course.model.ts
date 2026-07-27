/**
 * Represents a course returned by the TMS API.
 * Mirrors `CourseResponseDto` from `GET /api/courses`.
 *
 * ASP.NET Core serializes JSON using camelCase by default
 * (e.g., `id`, `maxCapacity`, `enrollmentCount`).
 */
export interface Course {
  id: number;
  code: string;
  title: string;
  maxCapacity: number;
  enrollmentCount: number;
}

/**
 * Represents the paginated response returned by
 * `GET /api/courses` (`PagedResponse<T>`).
 */
export interface PagedResponse<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
}

/**
 * Represents a single HATEOAS link returned by
 * `CourseDetailDto.Links` from `GET /api/courses/{id}`.
 */
export interface CourseLink {
  href: string;
  rel: string;
  method: string;
}

/**
 * Represents the detailed course payload returned by
 * `GET /api/courses/{id}`.
 *
 * Extends `Course` by including the collection of links.
 */
export interface CourseDetail extends Course {
  links: readonly CourseLink[];
}